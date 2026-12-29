import unittest

from frequencies import adjacent, tokens


class FrequencyTest(unittest.TestCase):
    def test_tokens(self):
        text = "हिंदी বাংলা می‌روم l'aria 'test' 123 하나"
        self.assertEqual([text[a:b] for a, b in tokens(text)],
                         ["हिंदी", "বাংলা", "می‌روم", "l'aria", "test", "하나"])

    def test_boundaries(self):
        self.assertEqual(list(adjacent("एक दो, तीन चार! cinq 42 six")),
                         [("एक", "दो"), ("तीन", "चार")])
