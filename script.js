const problems = [
    // --- 初級 (Beginner) ---
    {
        id: "b1",
        level: "beginner",
        title: "Q1. 変数と文字列出力",
        text: "変数 <code>name</code> にあなたの名前を代入し、「Hello, [名前]!」と出力するプログラムを書いてください。",
        hint: "文字列の連結には <code>+</code> を使うか、f文字列（<code>f\"Hello, {name}!\"</code>）を使用します。",
        code: `name = "suzuy"
print(f"Hello, {name}!")`,
        explanation: `
            <ul>
                <li><code>name = "suzuy"</code> で変数に文字列を代入します。</li>
                <li><code>f"..."</code> はf文字列（フォーマット文字列）と呼ばれ、文字列内に変数の値を直接埋め込むことができる便利な機能です。</li>
                <li><code>print()</code> 関数を用いて結果を画面に出力します。</li>
            </ul>
        `
    },
    {
        id: "b2",
        level: "beginner",
        title: "Q2. リストの基本操作",
        text: "数値 1 から 5 までが格納されたリスト <code>numbers</code> を作成し、リストの3番目の要素（数値3）を出力してください。",
        hint: "Pythonのリストのインデックスは 0 から始まります。",
        code: `numbers = [1, 2, 3, 4, 5]
print(numbers[2])`,
        explanation: `
            <ul>
                <li>リストは <code>[]</code> を用いて作成し、カンマで要素を区切ります。</li>
                <li>リストの要素にアクセスするには <code>リスト名[インデックス]</code> とします。インデックスは0から始まるため、3番目の要素は <code>[2]</code> となります。</li>
            </ul>
        `
    },
    {
        id: "b3",
        level: "beginner",
        title: "Q3. 条件分岐 (if文)",
        text: "変数 <code>score</code> が 80 以上の場合は「合格」、そうでない場合は「不合格」と出力するコードを書いてください。",
        hint: "<code>if ...:</code> と <code>else:</code> を使用します。コロン(:)とインデントを忘れないようにしましょう。",
        code: `score = 85

if score >= 80:
    print("合格")
else:
    print("不合格")`,
        explanation: `
            <ul>
                <li><code>if 条件式:</code> で条件を指定し、条件が真(True)の場合にその下のインデントされたブロックが実行されます。</li>
                <li><code>else:</code> は、上記のどの条件にも当てはまらなかった場合に実行されます。</li>
                <li>Pythonではインデント（通常はスペース4つ）がブロックの範囲を表すため、正確なインデントが必須です。</li>
            </ul>
        `
    },
    {
        id: "b4",
        level: "beginner",
        title: "Q4. 繰り返し処理 (forループ)",
        text: "<code>for</code> ループを使用して、0 から 4 までの数値を順番に出力してください。",
        hint: "指定した回数繰り返すには <code>range()</code> 関数が便利です。",
        code: `for i in range(5):
    print(i)`,
        explanation: `
            <ul>
                <li><code>range(5)</code> は 0 から 4 までの連続した数値を生成します（5は含まれません）。</li>
                <li><code>for 変数 in イテラブル:</code> の構文で、順番に値を取り出してループ処理を行います。</li>
            </ul>
        `
    },
    {
        id: "b5",
        level: "beginner",
        title: "Q5. 関数の定義",
        text: "2つの引数 <code>a</code> と <code>b</code> を受け取り、その和を返す関数 <code>add_numbers(a, b)</code> を定義し、実際に呼び出して結果を出力してください。",
        hint: "関数を定義するには <code>def</code> キーワードを使用し、結果を返すには <code>return</code> を使用します。",
        code: `def add_numbers(a, b):
    return a + b

result = add_numbers(3, 7)
print(result)`,
        explanation: `
            <ul>
                <li><code>def 関数名(引数):</code> で関数を定義します。</li>
                <li><code>return</code> キーワードで、関数の処理結果を呼び出し元に返します。</li>
                <li>定義した関数は <code>関数名(引数)</code> で呼び出すことができます。</li>
            </ul>
        `
    },
    
    // --- 中級 (Intermediate) ---
    {
        id: "i1",
        level: "intermediate",
        title: "Q6. 辞書 (Dictionary) の操作",
        text: "辞書 <code>student = {'name': 'Taro', 'age': 20}</code> に、新しいキー <code>'major'</code> と値 <code>'Computer Science'</code> を追加し、辞書全体を出力してください。",
        hint: "辞書に新しい要素を追加するには、<code>辞書名[キー] = 値</code> とします。",
        code: `student = {'name': 'Taro', 'age': 20}
student['major'] = 'Computer Science'
print(student)`,
        explanation: `
            <ul>
                <li>辞書は <code>{}</code> を使い、<code>キー: 値</code> のペアでデータを管理します。</li>
                <li>既存の辞書にキーが存在しない場合、<code>student['major'] = '...'</code> のような代入を行うと新しい要素として追加されます。</li>
            </ul>
        `
    },
    {
        id: "i2",
        level: "intermediate",
        title: "Q7. リスト内包表記",
        text: "1から10までの数値のうち、偶数だけを2乗した要素を持つリストを『リスト内包表記』を用いて1行で作成し、出力してください。",
        hint: "<code>[式 for 変数 in イテラブル if 条件]</code> の形を使います。余りを求めるには <code>%</code> 演算子を使用します。",
        code: `even_squares = [x**2 for x in range(1, 11) if x % 2 == 0]
print(even_squares)`,
        explanation: `
            <ul>
                <li>リスト内包表記は、既存のリストなどから新しいリストを簡潔に作成するPython特有の文法です。</li>
                <li><code>range(1, 11)</code> で1〜10を生成し、<code>if x % 2 == 0</code> で偶数のみをフィルタリングします。</li>
                <li>条件を満たした <code>x</code> に対して、<code>x**2</code> (2乗) を計算しリストに格納しています。</li>
            </ul>
        `
    },
    {
        id: "i3",
        level: "intermediate",
        title: "Q8. 例外処理 (try-except)",
        text: "変数 <code>a = 10</code> を変数 <code>b = 0</code> で割る計算を試み、<code>ZeroDivisionError</code> が発生した場合は「0で割ることはできません」と出力するコードを書いてください。",
        hint: "エラーが発生しそうなコードを <code>try:</code> 内に書き、エラー発生時の処理を <code>except エラー名:</code> に書きます。",
        code: `a = 10
b = 0

try:
    result = a / b
    print(result)
except ZeroDivisionError:
    print("0で割ることはできません")`,
        explanation: `
            <ul>
                <li><code>try ... except</code> ブロックを使用することで、プログラムを強制終了させることなくエラーを捕捉（キャッチ）できます。</li>
                <li>特定の例外（この場合は <code>ZeroDivisionError</code>）を指定することで、エラーの種類に応じた適切な処置を行えます。</li>
            </ul>
        `
    },
    {
        id: "i4",
        level: "intermediate",
        title: "Q9. ファイルの読み書き(with構文)",
        text: "テキストファイル <code>sample.txt</code> に「Hello Python」と書き込んだ後、同じファイルを読み込んで内容を出力してください。<br><small>※実行環境としてカレントディレクトリを使用するものとします。</small>",
        hint: "ファイル操作には、自動でファイルを閉じてくれる <code>with open() as</code> 構文を使うのが安全です。（書き込み時は <code>mode='w'</code>、読み込み時は <code>mode='r'</code>）",
        code: `# 書き込み
with open('sample.txt', 'w', encoding='utf-8') as f:
    f.write("Hello Python")

# 読み込み
with open('sample.txt', 'r', encoding='utf-8') as f:
    content = f.read()
    print(content)`,
        explanation: `
            <ul>
                <li><code>with</code> 構文を使用すると、ブロックを抜けた時に自動的に <code>close()</code> が呼ばれるため、リソースの解放忘れを防ぐことができます。</li>
                <li><code>open(ファイル名, モード)</code> のモードは、<code>'w'</code> が上書き書き込み、<code>'r'</code> が読み込みです。</li>
            </ul>
        `
    },
    {
        id: "i5",
        level: "intermediate",
        title: "Q10. 再帰関数",
        text: "引数 <code>n</code> を受け取り、nの階乗（n!）を計算して返す再帰関数 <code>factorial(n)</code> を定義してください。また、<code>factorial(5)</code> の結果を出力してください。",
        hint: "5! = 5 * 4 * 3 * 2 * 1 です。関数の中で自分自身を呼び出すのが再帰です。終了条件（nが0または1の場合）を忘れずに。",
        code: `def factorial(n):
    if n == 0 or n == 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))  # 120`,
        explanation: `
            <ul>
                <li>再帰関数とは、内部で自分自身の関数を呼び出す関数のことです。</li>
                <li>必ず「再帰呼び出しを止める終了条件」が必要です。ここでは <code>n == 0 or n == 1</code> の時に <code>1</code> を返して再帰を終了しています。</li>
            </ul>
        `
    },

    // --- 上級 (Advanced) ---
    {
        id: "a1",
        level: "advanced",
        title: "Q11. クラスとオブジェクト指向",
        text: "<code>name</code> と <code>age</code> を属性として持ち、<code>\"My name is [name], [age] years old.\"</code> と出力するメソッド <code>introduce()</code> を持つ <code>Person</code> クラスを定義してください。インスタンスを作成しメソッドを呼び出してください。",
        hint: "初期化メソッドは <code>__init__(self, ...)</code> で定義します。メソッドの第一引数には <code>self</code> が入ります。",
        code: `class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age
        
    def introduce(self):
        print(f"My name is {self.name}, {self.age} years old.")

# インスタンス化
student = Person("Alice", 21)
student.introduce()`,
        explanation: `
            <ul>
                <li><code>class</code> キーワードを用いてクラスを定義します。クラスは設計図のような役割を果たします。</li>
                <li><code>__init__</code> はコンストラクタ（初期化メソッド）と呼ばれ、インスタンスが作成される際に自動で呼び出されます。</li>
                <li><code>self</code> はインスタンス自身を指し、インスタンス変数へのアクセスに使用します。</li>
            </ul>
        `
    },
    {
        id: "a2",
        level: "advanced",
        title: "Q12. デコレータ (Decorator)",
        text: "関数の実行前後に「Start」「End」と出力するデコレータ <code>my_decorator</code> を作成してください。その後、任意の関数にこのデコレータを適用して実行してください。",
        hint: "デコレータは関数を受け取り、内部でラッパー関数(wrapper)を定義して返します。適用するには <code>@my_decorator</code> を使います。",
        code: `def my_decorator(func):
    def wrapper(*args, **kwargs):
        print("Start")
        result = func(*args, **kwargs)
        print("End")
        return result
    return wrapper

@my_decorator
def say_hello():
    print("Hello!")

say_hello()`,
        explanation: `
            <ul>
                <li>デコレータは、既存の関数を変更することなく、機能を追加するための強力な機能です。</li>
                <li>関数を引数に取る関数として実装し、内部で <code>wrapper</code> 関数を定義します。</li>
                <li><code>*args, **kwargs</code> を使うことで、任意の数の引数やキーワード引数を受け取れる汎用的なラッパーを作成できます。</li>
            </ul>
        `
    },
    {
        id: "a3",
        level: "advanced",
        title: "Q13. ジェネレータ (Generator)",
        text: "1からnまでの数値を順番に返す（<code>yield</code>する）ジェネレータ関数 <code>count_up_to(n)</code> を作成し、forループで5までの値を取得して出力してください。",
        hint: "<code>return</code> の代わりに <code>yield</code> を使用すると、関数の状態が保持され、順番に値を生成できます。",
        code: `def count_up_to(n):
    for i in range(1, n + 1):
        yield i

for number in count_up_to(5):
    print(number)`,
        explanation: `
            <ul>
                <li>ジェネレータはイテレータの一種で、全ての値を一度にメモリに保持するのではなく、1つずつ値を生成（yield）します。</li>
                <li>これにより、大量のデータを処理する際などにメモリの消費を大幅に抑えることができます（遅延評価）。</li>
                <li>関数内で <code>yield</code> が実行されると値を返し、関数の実行は一時停止します。次回の呼び出しでその続きから再開されます。</li>
            </ul>
        `
    },
    {
        id: "a4",
        level: "advanced",
        title: "Q14. ラムダ式と map 関数",
        text: "<code>map</code> 関数とラムダ式（無名関数）を使用して、リスト <code>[1, 2, 3, 4]</code> のすべての要素を2倍にした新しいリストを作成してください。",
        hint: "<code>map(関数, イテラブル)</code> の形になります。関数部分に <code>lambda x: ...</code> を指定します。",
        code: `numbers = [1, 2, 3, 4]
doubled = list(map(lambda x: x * 2, numbers))
print(doubled)`,
        explanation: `
            <ul>
                <li>ラムダ式 <code>lambda 引数: 返り値となる式</code> は、短い無名関数を簡潔に定義する構文です。</li>
                <li><code>map</code> 関数は、リストなどの全要素に対して指定した関数を適用する高階関数です。</li>
                <li><code>map</code> の返り値はイテレータ（mapオブジェクト）なので、<code>list()</code> でリスト型に変換しています。</li>
            </ul>
        `
    },
    {
        id: "a5",
        level: "advanced",
        title: "Q15. 正規表現 (reモジュール)",
        text: "<code>re</code> モジュールを用いて、文字列 <code>\"私のメールアドレスは test@example.com です。\"</code> からメールアドレス部分だけを抽出して出力してください。",
        hint: "<code>re.search()</code> を使ってパターンにマッチさせます。メールの正規表現パターンの例：<code>r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}'</code>",
        code: `import re

text = "私のメールアドレスは test@example.com です。"
pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'

match = re.search(pattern, text)
if match:
    print(match.group())`,
        explanation: `
            <ul>
                <li>正規表現を扱うために <code>import re</code> を行います。</li>
                <li><code>re.search(パターン, 文字列)</code> は文字列全体からパターンにマッチする最初の部分を検索します。</li>
                <li>マッチオブジェクトが得られた場合、<code>match.group()</code> で実際の合致した文字列を取得できます。</li>
                <li><code>r'...'</code> のように <code>r</code> を前置することで「raw文字列」となり、バックスラッシュがエスケープ文字として解釈されるのを防ぎます（正規表現では必須級です）。</li>
            </ul>
        `
    }
];

// 簡易的なシンタックスハイライト関数
function highlightPython(code) {
    let highlighted = code
        // キーワード
        .replace(/\b(def|class|import|from|return|if|elif|else|for|in|while|try|except|with|as|yield|lambda)\b/g, '<span class="syntax-keyword">$1</span>')
        // 組み込み関数など
        .replace(/\b(print|range|len|map|list|open|self|tuple|set|dict)\b/g, '<span class="syntax-function">$1</span>')
        // 文字列 (シングル・ダブル対応の簡易版)
        .replace(/(['"]).*?\1/g, '<span class="syntax-string">$&</span>')
        // 数値
        .replace(/\b(\d+)\b/g, '<span class="syntax-number">$1</span>')
        // コメント
        .replace(/(#.*)$/gm, '<span class="syntax-comment">$1</span>');
    
    return highlighted;
}

// 問題のレンダリング
function renderQuestions(level) {
    const container = document.getElementById('questions-container');
    container.innerHTML = '';
    
    const filteredProblems = problems.filter(p => p.level === level);
    
    filteredProblems.forEach((problem, index) => {
        // カードのHTML構築
        const card = document.createElement('div');
        card.className = 'question-card';
        card.style.animationDelay = `${index * 0.1}s`; // 順番にフェードイン
        
        const badgeClass = `badge-${level}`;
        const badgeText = level === 'beginner' ? '初級' : level === 'intermediate' ? '中級' : '上級';
        
        card.innerHTML = `
            <div class="question-header">
                <h2 class="question-title">${problem.title}</h2>
                <span class="question-badge ${badgeClass}">${badgeText}</span>
            </div>
            <div class="question-text">
                ${problem.text}
            </div>
            
            <div class="card-actions">
                <button class="btn btn-hint" onclick="toggleHint('${problem.id}')">
                    <i class="fa-regular fa-lightbulb"></i> ヒントを見る
                </button>
                <button class="btn btn-primary btn-answer" onclick="toggleAnswer('${problem.id}', event)">
                    <i class="fa-solid fa-code"></i> 解答と解説を見る
                </button>
            </div>
            
            <!-- ヒントエリア -->
            <div id="hint-${problem.id}" class="expandable-content">
                <div class="hint-content">
                    <i class="fa-solid fa-circle-info"></i> ${problem.hint}
                </div>
            </div>
            
            <!-- 解答エリア -->
            <div id="answer-${problem.id}" class="expandable-content">
                <div class="code-block-wrapper">
                    <div class="code-header">
                        <span>solution.py</span>
                        <i class="fa-brands fa-python"></i>
                    </div>
                    <pre><code>${highlightPython(problem.code)}</code></pre>
                </div>
                
                <div class="explanation-content">
                    <h4><i class="fa-solid fa-book-open"></i> 解説</h4>
                    ${problem.explanation}
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// タブの切り替えイベント
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // アクティブクラスの切り替え
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        
        // 問題の再レンダリング
        const level = e.currentTarget.getAttribute('data-level');
        renderQuestions(level);
    });
});

// トグル関数 (ヒント)
window.toggleHint = function(id) {
    const element = document.getElementById(`hint-${id}`);
    element.classList.toggle('show');
};

// トグル関数 (解答と解説)
window.toggleAnswer = function(id, event) {
    const element = document.getElementById(`answer-${id}`);
    element.classList.toggle('show');
    
    // ボタンのテキスト切り替え
    const btn = event.currentTarget;
    if (element.classList.contains('show')) {
        btn.innerHTML = '<i class="fa-solid fa-eye-slash"></i> 閉じる';
    } else {
        btn.innerHTML = '<i class="fa-solid fa-code"></i> 解答と解説を見る';
    }
};

// 初期表示
document.addEventListener('DOMContentLoaded', () => {
    renderQuestions('beginner');
});
