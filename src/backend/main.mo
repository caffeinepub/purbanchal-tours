import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import List "mo:core/List";

actor {
  type Package = {
    id : Nat;
    name : Text;
    destination : Text;
    durationDays : Nat;
    priceUSD : Nat;
    description : Text;
    inclusions : [Text];
    imageUrl : Text;
  };

  type Vehicle = {
    id : Nat;
    name : Text;
    vehicleType : Text; // "car" or "bike"
    model : Text;
    capacityOrCC : Text;
    pricePerDay : Nat;
    available : Bool;
    imageUrl : Text;
  };

  type Hotel = {
    id : Nat;
    name : Text;
    location : Text;
    pricePerNight : Nat;
    amenities : [Text];
    rating : Text;
    imageUrl : Text;
  };

  type Inquiry = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    serviceType : Text;
    message : Text;
    timestamp : Int;
  };

  let packageData = [
    {
      id = 1;
      name = "Bhutan Discovery";
      destination = "Thimphu, Paro, Punakha";
      durationDays = 7;
      priceUSD = 1200;
      description = "Explore the mystical kingdom of Bhutan with guided tours, cultural experiences, and scenic landscapes.";
      inclusions = [
        "Accommodation",
        "Guided tours",
        "Meals",
        "Transport",
        "Permits",
      ];
      imageUrl = "bhutan.jpg";
    },
    {
      id = 2;
      name = "Meghalaya Waterfalls";
      destination = "Shillong, Cherrapunji";
      durationDays = 5;
      priceUSD = 800;
      description = "Witness the stunning waterfalls of Meghalaya, cave exploration and visit to the living root bridges.";
      inclusions = [
        "Hotel stay",
        "Transport",
        "Entry fees",
        "Breakfast",
      ];
      imageUrl = "meghalaya.jpg";
    },
    {
      id = 3;
      name = "Kaziranga Safari";
      destination = "Kaziranga National Park";
      durationDays = 3;
      priceUSD = 600;
      description = "Experience wildlife safaris in Kaziranga, home to the great Indian one-horned rhinoceros.";
      inclusions = [
        "Safari jeep",
        "Accommodation",
        "Park entry",
        "Meals",
      ];
      imageUrl = "kaziranga.jpg";
    },
    {
      id = 4;
      name = "Sikkim Adventure";
      destination = "Gangtok, North Sikkim";
      durationDays = 6;
      priceUSD = 1100;
      description = "Explore the natural beauty and adventure activities in Sikkim, including treks and lake visits.";
      inclusions = [
        "Guided treks",
        "Accommodation",
        "Meals",
        "Transport",
      ];
      imageUrl = "sikkim.jpg";
    },
    {
      id = 5;
      name = "Arunachal Pradesh";
      destination = "Tawang, Ziro, Itanagar";
      durationDays = 8;
      priceUSD = 1350;
      description = "Discover the beauty of Arunachal Pradesh, including monasteries, wildlife and local cultures.";
      inclusions = [
        "Hotel stays",
        "Guided tours",
        "Meals",
        "Transport",
      ];
      imageUrl = "arunachal.jpg";
    },
    {
      id = 6;
      name = "Darjeeling Tea Tour";
      destination = "Darjeeling";
      durationDays = 4;
      priceUSD = 750;
      description = "Experience the best of Darjeeling, including tea garden visits, hill station adventure and cultural tours.";
      inclusions = [
        "Tea tours",
        "Hotel accommodation",
        "Daily breakfast",
        "Transport",
      ];
      imageUrl = "darjeeling.jpg";
    },
  ];

  let vehicleData = [
    // Cars
    {
      id = 1;
      name = "SUV";
      vehicleType = "car";
      model = "Toyota Innova";
      capacityOrCC = "7-seater";
      pricePerDay = 80;
      available = true;
      imageUrl = "suv.jpg";
    },
    {
      id = 2;
      name = "Sedan";
      vehicleType = "car";
      model = "Hyundai Verna";
      capacityOrCC = "4-seater";
      pricePerDay = 60;
      available = true;
      imageUrl = "sedan.jpg";
    },
    {
      id = 3;
      name = "Tempo Traveller";
      vehicleType = "car";
      model = "Force Traveller";
      capacityOrCC = "12-seater";
      pricePerDay = 120;
      available = true;
      imageUrl = "tempo.jpg";
    },
    {
      id = 4;
      name = "Mini Van";
      vehicleType = "car";
      model = "Maruti Suzuki";
      capacityOrCC = "6-seater";
      pricePerDay = 55;
      available = true;
      imageUrl = "van.jpg";
    },
    // Bikes
    {
      id = 5;
      name = "Royal Enfield Himalayan";
      vehicleType = "bike";
      model = "RE Himalayan";
      capacityOrCC = "411cc";
      pricePerDay = 35;
      available = true;
      imageUrl = "himalayan.jpg";
    },
    {
      id = 6;
      name = "KTM Adventure";
      vehicleType = "bike";
      model = "KTM 390 Adventure";
      capacityOrCC = "373cc";
      pricePerDay = 40;
      available = true;
      imageUrl = "ktm.jpg";
    },
    {
      id = 7;
      name = "Honda CB";
      vehicleType = "bike";
      model = "Honda CB Hornet";
      capacityOrCC = "160cc";
      pricePerDay = 25;
      available = true;
      imageUrl = "honda.jpg";
    },
    {
      id = 8;
      name = "Royal Enfield Classic";
      vehicleType = "bike";
      model = "RE Classic 350";
      capacityOrCC = "346cc";
      pricePerDay = 30;
      available = true;
      imageUrl = "classic.jpg";
    },
  ];

  let hotelData = [
    {
      id = 1;
      name = "Gateway Hotel Guwahati";
      location = "Guwahati, Assam";
      pricePerNight = 120;
      amenities = ["WiFi", "Restaurant", "Airport pickup", "Spa"];
      rating = "4.5";
      imageUrl = "gateway_guwahati.jpg";
    },
    {
      id = 2;
      name = "Pine Hill Resort";
      location = "Shillong, Meghalaya";
      pricePerNight = 90;
      amenities = ["Mountain view", "Free breakfast", "Bar", "Parking"];
      rating = "4.3";
      imageUrl = "pinehill_shillong.jpg";
    },
    {
      id = 3;
      name = "Gangtey Palace";
      location = "Paro, Bhutan";
      pricePerNight = 200;
      amenities = [
        "Heritage property",
        "Scenic balconies",
        "Cultural shows"
      ];
      rating = "4.8";
      imageUrl = "gangtey_paro.jpg";
    },
    {
      id = 4;
      name = "The Royal Oak";
      location = "Gangtok, Sikkim";
      pricePerNight = 110;
      amenities = ["Free WiFi", "Rooftop restaurant", "Gym"];
      rating = "4.6";
      imageUrl = "royaloak_gangtok.jpg";
    },
    {
      id = 5;
      name = "Tawang Inn";
      location = "Tawang, Arunachal Pradesh";
      pricePerNight = 95;
      amenities = ["Heated rooms", "Traditional cuisine"];
      rating = "4.2";
      imageUrl = "tawang_inn.jpg";
    },
    {
      id = 6;
      name = "Darjeeling Delight";
      location = "Darjeeling, West Bengal";
      pricePerNight = 105;
      amenities = [
        "Tea garden views",
        "Breakfast included",
        "Guided tours"
      ];
      rating = "4.7";
      imageUrl = "darjeeling_delight.jpg";
    },
  ];

  let packageMap = Map.empty<Nat, Package>();
  let vehicleMap = Map.empty<Nat, Vehicle>();
  let hotelMap = Map.empty<Nat, Hotel>();

  for (p in packageData.values()) {
    packageMap.add(p.id, p);
  };

  for (v in vehicleData.values()) {
    vehicleMap.add(v.id, v);
  };

  for (h in hotelData.values()) {
    hotelMap.add(h.id, h);
  };

  var nextInquiryId = 1;
  let inquiryList = List.empty<Inquiry>();

  public query ({ caller }) func getPackages() : async [Package] {
    packageMap.values().toArray();
  };

  public query ({ caller }) func getVehicles() : async [Vehicle] {
    vehicleMap.values().toArray();
  };

  public query ({ caller }) func getHotels() : async [Hotel] {
    hotelMap.values().toArray();
  };

  public shared ({ caller }) func submitInquiry(
    name : Text,
    email : Text,
    phone : Text,
    serviceType : Text,
    message : Text,
    timestamp : Int,
  ) : async Bool {
    let newInquiry : Inquiry = {
      id = nextInquiryId;
      name;
      email;
      phone;
      serviceType;
      message;
      timestamp;
    };

    inquiryList.add(newInquiry);
    nextInquiryId += 1;
    true;
  };

  public query ({ caller }) func getInquiries() : async [Inquiry] {
    inquiryList.toArray();
  };
};
