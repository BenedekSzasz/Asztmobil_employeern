import { FlatList } from 'react-native';
import { StyleSheet, Text, View } from 'react-native'

const employees = [
    {id: 1, name: 'Erős Béla', city: 'Szeged'},
    {id: 2, name: 'Fárog András', city: 'Szeged'},
    {id: 3, name: 'Szabó Jenő', city: 'Szeged'}
];

const Body = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Dolgozók</Text>

      <FlatList
        data={employees}
        renderItem={({ item }) => (
            <View style={styles.item}>
                <Text style={styles.text}>{item.name}</Text>
                <Text style={styles.text}>{item.city}</Text>
            </View>
        )}
        />
    </View>
  )
}

export default Body

const styles = StyleSheet.create({

    container: {
        backgroundColor: 'lightgreen',
        flex: 1,
        width: '100%'
    },

    item: {
        backgroundColor: "crimson",
        flexDirection: 'row',
        borderColor: 'Black',
        borderStyle: 'solid',
        borderWidth: 1,
    },

    text: {
        padding: 10,
        fontSize: 22,
        margin: 5,
        color: 'white'
    },
    

})