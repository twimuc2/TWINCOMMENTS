const correctPassword = "";
const password = prompt("🔐 الرجاء إدخال كلمة المرور للدخول:");
if (password !== correctPassword) {
  alert("❌ كلمة المرور غير صحيحة. سيتم تحويلك.");
  window.location.href = "https://google.com/";
}

function createCommenter(containerId, instanceId) {
  const container = document.getElementById(containerId);
  container.innerHTML = `
    <h3>🚀 النظام ${instanceId}</h3>
    <label>🎫 توكنات Bearer</label>
    <textarea id="tokens_${instanceId}" rows="3" placeholder="Bearer ...">Bearer 249044392|P9AyDb3hYBN3DWTCfv0oVBSNkzeCoWYbv9qiZlGS
Bearer 249052164|asodFWpwC9iMzgoBBtuG4QkTe3PxUstdBKpBjrIt
Bearer 249045152|53Bvkzl5dTUR7ztkQyLKorzvM4nkxsA42f8uQCEx
Bearer 246039243|MMIpu53XIW9YmAawCjd1TJPMybjxODaG5zEsjZjn
Bearer 249048868|vtWcbUgXVRFDsAg3KqlMjEuaHg5adfUm6FClQ0Sf
Bearer 249050025|HXvrR3auLTHCNdnursboM8YF2GWsEFuxeGizIy27
Bearer 246034505|bYatiEq9wIZyEjf4WCcTNDvTIxDFfO50hat4VWqh
Bearer 249051243|hY2hFSzYDChUxzrdjA8GfwQLxLOeujtgbS0fsfG2
Bearer 249046161|2pRGmIkbKT7yPR6df3uBagHpwvw0nr4uw5V0qOyq
Bearer 249047465|nP8C6rZTOUP0ogr5w9LShMkLBjcpkwiNdTOYQu5e
Bearer 248958698|OcdkJlv0CW65e96YlhbS8U5c3MbilKqM7swlFoeu
Bearer 246049177|BHP6zupneYlDS55omAyaB2I4beE1PT4puYvrAemT
Bearer 247490182|VHsY0vo6x09KwNmmE4wGJLUv1DADhVfmCF2Hzta1
Bearer 246437616|eysXvgWm8ZxpSzc1u9kT7sU0zba9h0nhIIo30d17
Bearer 247495424|SWyvVezxFhiyFe5cwT7UQ5m5lCCUROTQAjhTIpMT
Bearer 247486113|EMEFtVNcjSgdOcgNbMSaLX40mC9jroZxYvh7tzrr
Bearer 247491475|HfBHJ0dZ2S7ihW8WRzWGjxs4Yw02degqWTadjpKk
Bearer 246456473|YcmmCO8yJHwSv6pQcvBO2DSVccItOzzAdCwUh6C7
Bearer 247492456|Im9VQDGc0f0r4mXKPS0hLwXz5s5D2NV2nYS8hoEn
Bearer 246044535|470ecot3YTG9wreYopE4v9igTZQ9FMo6d60XPIyR
Bearer 248985400|RST8Ey3VSNXgJzNUN7PZQRM9Cy0Jco2nFC60xtR7
Bearer 248982750|aBdVNwtFLzehzRblK42EfTi7mN6fKXkSDbtDvVNE
Bearer 248977639|vJwKJzQDnW0cwfutNu2sGPO2YTKc1yL1N6N8IWSO
Bearer 248980836|P0VjIv3fXZ6qKgVTVlvphvuG6EkitUBqcRT5XF6x
Bearer 248965488|FHY0gYaggrCklOhVrPtRAUABTkQQvMzOhSWbFbww
Bearer 248972384|cgF3OMv5wKO67U4ORTjHJSBnDCBscQ8Tmzyi2i9j
Bearer 248984091|TTvOK8AfXtfa09fbGP5D7du842WqGoVeN5GclgIN
Bearer 248967219|ObzocNssAIBpaxHNsauyagwnNXnYbNrpRzWW9ZkR
Bearer 248979531|yD31MTwUXYhgfvrTrGKBCO8re4j8jn4XiXsYObtJ
Bearer 248969358|hAhAUbWHrhXvV2ReCertGUhnQ86iglThiZFDENYf
Bearer 249002425|yIOr1aSmqk3U8WC320RztzPsNpzuWtNQp5cem6b2
Bearer 248996564|SCsShcivl5B4BatD6EBz2ezzkGszm4fp3rYbixDA
Bearer 248991950|2h19uD8dOhm5E8sygGnzXnf4UYlLa0F0zjVYNlpG
Bearer 248999776|qrKnOVq7eryKYoBd9PHf9sdUwAD6n47N3wcycEni
Bearer 248994293|8Lgb7FBor0OBVX2yOKE8dMAhkrbka6ko30tYtRAr
Bearer 248989526|zNF2pFiz9P5xY4uGODsYhv993aeM06i5KkRZPw5B
Bearer 248988293|dKNiyzjQ8ooniTNHyxQpHoMx5X99aoFfao5JFa5X
Bearer 248993148|ThEiHQ715jczwA19WQxThir9bTGltKzsOA0g05o9
Bearer 249001521|ZkWpjLkaV6rKyYw0xQHBeZWl0Aw7GPd9ibxINrOW
Bearer 248998363|m3C6x8kZoBeyXeb4paSPSnspcqnEb71EfozpIHpP
Bearer 249037356|KbPJobyC98arqqSk23JrqfYcKYUd5U7bwjrGwRKr
Bearer 249006301|cnMtEN2ea1Yi7XmPZz4H8Ta3QB2vv5XWQf9eseiG
Bearer 249012725|HgNnuKEDxNaUTzXMwGI4f0Sr6weNQ2KkiiUt5c4t
Bearer 249008781|bGYppEUkVS9SzxsGMK7jlQlpwIziGGzTgdB8b7L0
Bearer 249003686|YXUxu8lUxneBCvqI9Ztmy10picnQxJMA3hsTA5hk
Bearer 249007103|bvcns5RPSnl8F0GLFKZSLTBS8WuhGZuLJ8Aykcmq
Bearer 249014834|2qhTmBWR9uVYSxEPzuA2MkBkBuSqSHVv4YS6TrAm
Bearer 249040173|3dYm4ZaSLi6xVtOOPJMp8hiQXMfucApxRI34Dl4q
Bearer 249016183|GDCUXCmtJYmDsYEiKzjCrnu4u65l4IadXbxIAZ72
Bearer 249033495|NrodzQ3zx275EgeGrgQng6uMWSTXAy1MsnksqpJ5
Bearer 249028975|07vmCWHJBcuGnJR74WZMx22ig7gPwvEfxwkbX1Py
Bearer 249032041|DVAWr8SaRX4muS6YuSHKvhtIBSPPE6LHfEudtmJP
Bearer 249042418|aVJOVsEvqLzLIPQIIw3TZLnlBO7awCxpJm3AGcA3
Bearer 249027290|a0ggbXgy843rNC4fLpBBUhgpG3jQqiv0lFhlZOrK
Bearer 249010530|BZYavLBIIkIRPa1CqaeBvGpzGMth5s6vD4zUH3Oo
Bearer 249011478|wyM3QrnD53e4mjoVQ3SevPkdnNzBiLRch3L2zHVl
Bearer 249005063|SQwKPgjp6ATomew23mDLzRQwmmGu4JIRFyCZyksE
</textarea>

    <label>💬 التعليقات (كل تعليق بسطر)</label>
    <textarea id="comments_${instanceId}" rows="4" placeholder="منور\nمتابع جديد 🔥"></textarea>
    <button class="saveBtn" onclick="saveComments(${instanceId})">💾 حفظ التعليقات</button>

    <label>📺 اسم القناة</label>
    <input type="text" id="channel_${instanceId}" value="BOND17" readonly>

    <label>⏱️ الوقت</label>
    <input type="number" id="interval_${instanceId}" value="1" min="1" />

    <button class="startBtn" onclick="start(${instanceId})">▶️ بدء</button>
    <button class="stopBtn" onclick="stop(${instanceId})">⛔ إيقاف</button>

    <div id="log_${instanceId}" class="log">📜 سجل العمليات:</div>
  `;
  loadSavedComments(instanceId);
}

createCommenter("commenter1", 1);
createCommenter("commenter2", 2);
createCommenter("commenter3", 3);

const state = {
  1: { intervalId: null, isRunning: false, previousComments: {} },
  2: { intervalId: null, isRunning: false, previousComments: {} },
  3: { intervalId: null, isRunning: false, previousComments: {} }
};

function log(message, id) {
  const div = document.getElementById(`log_${id}`);
  div.innerHTML += `📝 ${message}<br>`;
  div.scrollTop
