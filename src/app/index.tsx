import { useState } from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
export default function Index() {
  const [data, setData] = useState([]);
  const [count, setCount] = useState(0);
  const [url, setUrl] = useState('');

  const getData = (artist: string) => {

    const url = 'https://itunes.apple.com/search?entity=musicTrack&term='+artist;
    //fetch('https://jsonplaceholder.typicode.com/todos/')
    setData([]);
    fetch(url)
      .then(response => response.json())
      .then(json => {
          //console.log(json);
          setData(json.results);
          console.log("DATA: ", data);
      })
  }

  return (
    <View style={styles.container}>
      <Text>Todo List</Text>
      <TouchableOpacity onPress={()=>getData("Enya")}
          style={{backgroundColor: 'green',
                  padding: 10,
                  margin: 10,
                  borderRadius: 5,
           }}>
              <Text style={{color: 'white', fontWeight: 'bold'}}>Get Data</Text>
      </TouchableOpacity>
      <FlatList
        data={data}
        keyExtractor={(item)=> item.id}
        renderItem={({item}) => (
          <View style={styles.list} key={item.id}>
            <Text>Artist: {item.artistName}</Text>
            <Text>Track: {item.trackName}</Text>
            <Image source={item.artworkUrl100} style={{width:100}} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  list: {
    backgroundColor: '#CCF',
    color: 'white',
    padding: 20,
    margin: 10,
    borderRadius: 10,
    borderColor: 'red',
    width: 400,
  }
});
