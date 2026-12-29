const loadingScreen = document.querySelector('.loading-screen');
window.addEventListener('load', () => {
		loadingScreen.style.opacity = '0';
		setTimeout(() => {
			
			loadingScreen.style.display = 'none';
		}, 200);
	
});



// const mnthSel = document.querySelector("#mnth");



var mnthNum = 0;
var dayNum = 0;
var mnthArray = ['All', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

var cntryArray = [];
var finalCntryArray = [];

var filterKey = 'all';	
var fltDay = 0;
var fltMonth = 0;
var filterCntry = 'all';

var prevDate = '';


var map = L.map('map', {
	worldCopyJump: true,
	center:[40, -25],
	zoomSnap: 0.05,
	zoom: 2.25,
	maxZoom: 19,
	minZoom: 2,
	zoomControl: false
});

var offcanvasElement = document.getElementById("leftnav");
var offcanvas = new bootstrap.Offcanvas(offcanvasElement);

var nukeIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--radioactive.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});

var voteIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--cross-mark-button.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});

var techIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--light-bulb.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});

var fistIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--raised-fist.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});

var warIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--crossed-swords.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});

var fireIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--fire.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});

var coupIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--military-helmet.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});

var legalIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--balance-scale.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});

var musicIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--musical-note.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});

var crimeIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--police-car-light.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});
var unityIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--handshake.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});
var independenceIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--broken-chain.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});
var strikeIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--placard.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});
var womenIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--female-sign.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});
var sportIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--soccer-ball.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});
var religionIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--place-of-worship.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});
var politicsIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--classical-building.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});
var royaltyIcon = new L.Icon({
	iconUrl: './markers/fluent-emoji-high-contrast--crown.png',
	iconSize:     [32, 32],
	iconAnchor:   [16, 16]
});



// Prevent default action on search form

$("button").on('click',function(e){
    e.preventDefault();

});


$("form").on('submit',function(e){
    e.preventDefault();

});


L.control.zoom({
	position: 'bottomright'
}).addTo(map);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	noWrap: true,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

var evntCnt = 0;
var edtCnt = 0;

var markerLayer = new L.geoJSON(eventDB, {
	onEachFeature: onEachFeature
});

console.log("Event count:" + evntCnt);
console.log("To edit count:" + edtCnt);


cntryArray.sort();
finalCntryArray = cntryArray.reduce(function (acc, curr) {
    if (!finalCntryArray.includes(curr)) {
        finalCntryArray.push(curr);
    }
    
    return finalCntryArray;
}, []);



const cntryDrpDn = document.getElementById("cntryDropDown");
finalCntryArray.forEach(item => {
	const li = document.createElement("li");
	li.textContent = item;
	li.classList.add("dropdown-item");
	li.href = "#";
	
	li.setAttribute("onclick","changeCountry('" + item + "')");
	cntryDrpDn.appendChild(li);
})


const cluster = L.markerClusterGroup({
	   showCoverageOnHover: false,
	   zoomToBoundsOnClick: false,
	   maxClusterRadius: 20
});
cluster.addLayer(markerLayer);
map.addLayer(cluster);

prevDate = '';


function markerClick(e) {
	console.log(map.getZoom());
	clickedMarker = e.target;
	eventTitle = clickedMarker.feature.properties.title;
	eventLoc = clickedMarker.feature.properties.location;
	eventBlurb = clickedMarker.feature.properties.description;
	eventDate = clickedMarker.feature.properties.datetxt;
	eventKeys = clickedMarker.feature.properties.keywords;
	eventImg = clickedMarker.feature.properties.image;
	eventAlt = clickedMarker.feature.properties.alt;
	
	if (clickedMarker.feature.properties.attr == null) {
		eventAttr = ""
	} else {
		eventAttr = '<span style="font-size:50%;">' + clickedMarker.feature.properties.attr + '</span>'
	};
	
	let ibHead = document.getElementById('infoBoxHead');
	ibHead.innerHTML='<h4>' + eventTitle + '</h4>';
	let ibBody = document.getElementById('infoBoxBody');
	if (clickedMarker.feature.properties.image == null) {
			ibBody.innerHTML='<h5>' + eventDate + '</h5><h5>Location: ' + eventLoc + '</h5><div style="width:200px; line-height:50%; float:right; margin-left:8px;"></div><p>' + eventBlurb + '</p>';
			
		} else {
			ibBody.innerHTML='<h5>' + eventDate + '</h5><h5>Location: ' + eventLoc + '</h5><div style="width:200px; line-height:50%; float:right; margin-left:8px;"><img src="./images/' + eventImg + '" class="img-fluid" alt="' + eventAlt + '" title="' + eventAlt + '" >' + eventAttr + '</div><p>' + eventBlurb + '</p>';
		};

	if (eventKeys.indexOf(', ') == -1) {
		createKeylink(eventKeys)
	} else {
		let spltKeys = eventKeys.split(', ');
		createKeylink(spltKeys[0]);
		const breakKeys = document.createElement('br');
		ibBody.appendChild(breakKeys);
		createKeylink(spltKeys[1]);
	};
	
	let coOrds = clickedMarker.getLatLng();
	map.flyTo([coOrds.lat, coOrds.lng], 10);
	$("#infoBox").modal('show');
	
}

function cntryClick(e) {
	
	clickedCntry = e.target;
	cntryName = clickedCntry.feature.properties.cntry_name;
	
	
	let ibHead = document.getElementById('infoBoxHead');
	ibHead.innerHTML='<h4>' + cntryName + '</h4>';
	let ibBody = document.getElementById('infoBoxBody');
	ibBody.innerHTML='Put something here';
	$("#infoBox").modal('show');
	
	
	

}

function onEachFeature(feature, layer) {
	
	evntCnt++;
	if (feature.properties.description.indexOf('Lorem ipsum') !== -1) {
		edtCnt++;
	}
	
	
	
	
	layer.on({
		click: markerClick
	});
	
	const eventLst = document.getElementById('eventList');
	
	const newDate = document.createElement('p');
	if (prevDate !== feature.properties.datetxt) {
		newDate.innerText = feature.properties.datetxt;
	};
	newDate.setAttribute("style", "font-size:70%; margin-bottom:0;");
	newDate.id = feature.properties.month + '/' + feature.properties.day;
	prevDate = feature.properties.datetxt;
	
	
	if (feature.properties.keywords.indexOf(', ') == -1) {
			iconKey = feature.properties.keywords
			
		} else {
			var spltKeys = feature.properties.keywords.split(', ');
			iconKey = spltKeys[0]
			};
				
	switch(iconKey) {
		case "Nuclear Weapons":
			layer.setIcon(nukeIcon);						
			break;
		case "Warfare":
			layer.setIcon(warIcon);						
			break;
		case "Disaster":
			layer.setIcon(fireIcon);						
			break;
		case "Protest":
			layer.setIcon(fistIcon);						
			break;
		case "Technology":
			layer.setIcon(techIcon);						
			break;
		case "Election":
			layer.setIcon(voteIcon);						
			break;
		case "Coup d`état":
			layer.setIcon(coupIcon);						
			break;
		case "Court case":
			layer.setIcon(legalIcon);						
			break;
		case "Music":
			layer.setIcon(musicIcon);						
			break;
		case "Law Enforcement":
			layer.setIcon(crimeIcon);						
			break;
		case "Unity":
			layer.setIcon(unityIcon);						
			break;
		case "Independence":
			layer.setIcon(independenceIcon);						
			break;
		case "Strike":
			layer.setIcon(strikeIcon);						
			break;
		case "Women's Rights":
			layer.setIcon(womenIcon);						
			break;
		case "Sport":
			layer.setIcon(sportIcon);						
			break;
		case "Religion":
			layer.setIcon(religionIcon);						
			break;
		case "Politics":
			layer.setIcon(politicsIcon);						
			break;
		case "Royalty":
			layer.setIcon(royaltyIcon);						
			break;
		
	};
	
	layer.bindTooltip(feature.properties.title);
	
	cntryArray.push(feature.properties.country);
	
	
	// Add to list in bar... Remove?
	const newEvent = document.createElement('a');
	newEvent.href = "#";
	newEvent.innerHTML = feature.properties.title;
	newEvent.setAttribute("style", "display:block; padding-bottom:6px;");
	newEvent.setAttribute("data-bs-dismiss", "offcanvas");
	newEvent.setAttribute("data-bs-target", "#leftnav");
	//newEvent.id = feature.properties.month + '/' + feature.properties.day;
	
	newEvent.onclick = function () {
		eventTitle = feature.properties.title;
		eventLoc = feature.properties.location;
		eventBlurb = feature.properties.description;
		eventDate = feature.properties.datetxt;
		eventKeys = feature.properties.keywords;
		eventImg = feature.properties.image;
		eventAlt = feature.properties.alt;
		
		if (feature.properties.attr == null) {
			eventAttr = ""
		} else {
			eventAttr = '<span style="font-size:50%;">' + feature.properties.attr + '</span>'
		};
		let ibHead = document.getElementById('infoBoxHead');
		ibHead.innerHTML='<h4>' + eventTitle + '</h4>';
		let ibBody = document.getElementById('infoBoxBody');
		if (feature.properties.image == null) {
			ibBody.innerHTML='<h5>' + eventDate + '</h5><h5>Location: ' + eventLoc + '</h5><div style="width:200px; line-height:50%; float:right; margin-left:8px;"></div><p>' + eventBlurb + '</p>';
			
		} else {
			ibBody.innerHTML='<h5>' + eventDate + '</h5><h5>Location: ' + eventLoc + '</h5><div style="width:200px; line-height:50%; float:right; margin-left:8px;"><img src="./images/' + eventImg + '" class="img-fluid" alt="' + eventAlt + '" title="' + eventAlt + '" >' + eventAttr + '</div><p>' + eventBlurb + '</p>';
		};
		
		//Multi Keyword
		if (eventKeys.indexOf(', ') == -1) {
			createKeylink(eventKeys)
		} else {
		var spltKeys = eventKeys.split(', ');
		createKeylink(spltKeys[0]);
		const breakKeys = document.createElement('br');
		ibBody.appendChild(breakKeys);
		createKeylink(spltKeys[1]);
		};
			
		var coOrds = layer.getLatLng();
		map.flyTo([coOrds.lat, coOrds.lng], 10);
		$("#infoBox").modal('show');
			
	};
	
//	if (month + 1 == feature.properties.month) {
		eventLst.appendChild(newDate);
		eventLst.appendChild(newEvent);
//	};
	
	
	
	
}



function createKeylink(addKey) {
	let ibBody = document.getElementById('infoBoxBody');
	const kwordLink = document.createElement('a');
	kwordLink.href = "#";
	kwordLink.innerText = addKey;
	kwordLink.setAttribute("style", "font-style:italic;");
	kwordLink.onclick = function () {
		topicBtn.innerHTML = addKey;
		filterKey = addKey;
		$("#infoBox").modal('hide');
		
		if (screen.width <= 540) {
			offcanvas.toggle()};
		refreshMap();
	};
	ibBody.appendChild(kwordLink);
	

}


function onEachCountry(feature, layer) {
	layer.on({
		click: cntryClick
	});
	
}


//Hide country layer when zoomed in
var cntryLayer = new L.geoJSON(countries68, {
	onEachFeature: onEachCountry
}).addTo(map);

cntryLayer.setStyle({
	color: "#ff4000", 
	weight: 1, 
	opacity: 0.3
});

map.on('zoomend', function (e) {
	
	if (e.target._zoom >= 10) {
		map.removeLayer(cntryLayer);
	} else {
		map.addLayer(cntryLayer);
	};
});

function applyFilter(feature) {
	if (fltDay > 0) {
		if (feature.properties.day != fltDay) {
			return false;
		}
	};
	if (fltMonth > 0) {
		if (feature.properties.month != fltMonth) {
			return false;
		}
	};
	
	if (filterCntry !== 'all') {
		if (feature.properties.country != filterCntry) {
			return false;
		}
	};
	
	if (filterKey !== 'all') {
		if (feature.properties.keywords.indexOf(filterKey) == -1) return false;
	};
	
	return true;
}



function refreshMap() {
	
	let newEventList = document.getElementById('eventList');
	newEventList.innerHTML='';
	
	cluster.clearLayers();
	
	
	
	
	markerLayer = L.geoJSON(eventDB, {
		filter: applyFilter,
		onEachFeature: onEachFeature,
		
	});
	
	cluster.addLayer(markerLayer);
	map.addLayer(cluster);
	
	
	map.flyTo([40, -25], 2.25)
	prevDate = '';
	
	if (newEventList.innerHTML == '') {
		newEventList.innerHTML='There are no events in this month with the keyword &quot;' +  filterKey + '&quot;';
	};
}




function changeKeyword(keyword) {
	
	filterKey = keyword;
	if (keyword === 'all') {
		topicBtn.innerHTML = '<i class="bi bi-filter"></i>&nbsp;Topic Filter';
	} else  topicBtn.innerHTML = '<i class="bi bi-filter"></i>&nbsp;' + keyword;
	
	filterMapByMonth();
//	refreshMap();
	
}



function filterMapByMonth() {
	if (fltmnthchk.checked == true){
		fltMonth = month + 1;
	} else {
		fltMonth = 0;
	};
	refreshMap();
}

function changeCountry(cntry) {
	filterCntry = cntry;
	alert(cntry);
	if (cntry === 'all') {
		cntryBtn.innerHTML = '<i class="bi bi-globe2"></i>&nbsp;Country Filter';
	} else  cntryBtn.innerHTML = '<i class="bi bi-globe2"></i>&nbsp;' + cntry;
	
//	refreshMap();
filterMapByMonth();
}

