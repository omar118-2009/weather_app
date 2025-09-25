let input =document.getElementById('search')
let btn =document.getElementById('btn-weather')
let result =document.getElementById('result')

btn.onclick=function (){
    getData()
}
function getData(){
    if(input.value===''){
        alert('enter name you want see it weather')
    }
    else{
        fetch(`https://api.weatherapi.com/v1/current.json?key=b94b5f9dbba945f184a174952252409&q=${input.value}`)
    .then(res =>{return res.json()}
 ).then(weather=>{
    result.innerHTML=`           <div class="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6">
                <div class="flex items-center justify-between">
                    <div>
                        <h2 class="text-2xl font-bold">${weather.location.name}</h2>
                        <p class="text-blue-100">${weather.location.name},${weather.location.country}</p>
                    </div>
                    <div class="text-right">
                        <p class="text-sm text-blue-100">Today</p>
                        <p class="text-blue-100">${weather.current.last_updated}</p>
                    </div>
                </div>
            </div>

            <!-- Main Weather Info -->
            <div class="p-6">
                <div class="flex items-center justify-between mb-6">
                    <div class="flex items-center">
                        <i class="fas fa-sun text-6xl text-yellow-400 mr-4"></i>
                        <div>
                            <div class="text-5xl font-bold text-gray-800">${weather.current.temp_c}C</div>
                            <div class="text-gray-600">Feels like ${weather.current.temp_f}F</div>
                        </div>
                    </div>
                    <div class="text-right">
                        <div class="text-xl font-semibold text-gray-800 capitalize">${weather.current.condition.text}</div>
                        
                    </div>
                </div>

                <!-- Weather Details Grid -->
                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-gray-50 rounded-lg p-4 text-center">
                        <i class="fas fa-eye text-blue-500 text-xl mb-2"></i>
                        <div class="text-sm text-gray-600">Visibility</div>
                        <div class="font-semibold text-gray-800">${weather.current.vis_miles} mi</div>
                    </div>
                    <div class="bg-gray-50 rounded-lg p-4 text-center">
                        <i class="fas fa-tint text-blue-500 text-xl mb-2"></i>
                        <div class="text-sm text-gray-600">Humidity</div>
                        <div class="font-semibold text-gray-800">${weather.current.humidity}%</div>
                    </div>
                    <div class="bg-gray-50 rounded-lg p-4 text-center">
                        <i class="fas fa-wind text-blue-500 text-xl mb-2"></i>
                        <div class="text-sm text-gray-600">Wind Speed</div>
                        <div class="font-semibold text-gray-800">${weather.current.wind_mph} mph</div>
                    </div>
                    <div class="bg-gray-50 rounded-lg p-4 text-center">
                        <i class="fas fa-thermometer-half text-blue-500 text-xl mb-2"></i>
                        <div class="text-sm text-gray-600">Pressure</div>
                        <div class="font-semibold text-gray-800">${weather.current.pressure_in} in</div>
                    </div>
                </div>`
 })

    }
}

