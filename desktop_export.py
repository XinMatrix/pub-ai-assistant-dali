"""Export a single explicitly selected record from XinMatrix's secretary.db."""
import argparse
import sqlite3
from pathlib import Path
from contextlib import closing


def read_record(db: Path, table: str, row: int) -> str:
    if row < 1 or table not in ('segments', 'entries'):
        raise ValueError('请指定有效记录')
    column = 'text' if table == 'segments' else 'body'
    uri = db.resolve(strict=True).as_uri() + '?mode=ro'
    with closing(sqlite3.connect(uri, uri=True)) as con:
        con.execute('PRAGMA query_only = ON')
        con.execute('PRAGMA trusted_schema = OFF')
        result = con.execute(f'SELECT {column} FROM {table} WHERE id=?', (row,)).fetchone()
    if not result or not isinstance(result[0], str) or not result[0].strip():
        raise ValueError('该记录不存在或为空')
    if len(result[0]) > 1500:
        raise ValueError('记录超过 1500 字。请从桌面端手动复制需要的一段。')
    return result[0].strip()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('db', type=Path)
    parser.add_argument('table', choices=['segments', 'entries'])
    parser.add_argument('row', type=int)
    parser.add_argument('out', type=Path)
    args = parser.parse_args()
    if args.out.suffix.lower() != '.txt':
        parser.error('输出应为一个新的 .txt 文件')
    try:
        body = read_record(args.db, args.table, args.row)
        with args.out.open('x', encoding='utf-8') as dest:
            dest.write(body)
    except (OSError, sqlite3.Error, ValueError) as error:
        parser.error(str(error))
    print('已导出一条记录。请先在本地检查并脱敏，切勿提交数据库或私有转写。')


if __name__ == '__main__':
    main()
