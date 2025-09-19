document.getElementById('countButton').addEventListener('click', count_vow);

function count_vow() 
{
    const txtBox = document.getElementById('textInput');
    let text = document.getElementById('textInput').value;

    let vowelCount = 0;
    if (txtBox.value!=='')
    {

    for (let i = 0; i < text.length; i++)
    {
        const char = text[i];
        if ('aeiouAEIOU'.includes(char))
        {
            vowelCount++;
        }
    }
    document.getElementById('textArea').value = "The number of vowels is: "+vowelCount;
    // document.getElementById('textInput').value="";
    document.getElementById('textInput').value="";
    }
    
}