import sqlite3
import tempfile
import unittest
from pathlib import Path
from contextlib import closing
from desktop_export import read_record


class ExportTest(unittest.TestCase):
    def test_selected_record_only(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / '模拟 secretary.db'
            with closing(sqlite3.connect(path)) as db:
                db.executescript("""
                    create table segments (id integer primary key, text text);
                    insert into segments values(1,'不导出的前一句'),(2,'周五交清单');
                    create table entries (id integer primary key, body text);
                    insert into entries values(1,'周会纪要');
                """)
            before = path.read_bytes()
            self.assertEqual(read_record(path, 'segments', 2), '周五交清单')
            self.assertEqual(read_record(path, 'entries', 1), '周会纪要')
            for table, row in [('entries', 3), ('other', 1), ('segments', -1)]:
                with self.assertRaises(ValueError):
                    read_record(path, table, row)
            self.assertEqual(path.read_bytes(), before)
