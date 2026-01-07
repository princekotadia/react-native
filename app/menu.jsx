import { StyleSheet, Appearance, Platform, SafeAreaView, ScrollView, FlatList, View, Text, Image } from "react-native";

import { Colors } from "@/constants/theme";
import { WayneTechItems } from '@/constants/MenuItems'
import MenuImages from '@/constants/MenuImages'
// import { ScrollView } from "react-native-reanimated/lib/typescript/Animated";

export default function MenuScreen(){
    const colorScheme = Appearance.getColorScheme()

    const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;

    const styles = createStyles(theme, colorScheme);

    const Container = Platform.OS === 'web' ? ScrollView : SafeAreaView;

    const seperatorComp = <View style = {styles.seperator}/>

    // const headerComp = <Text>Top of List</Text>
    const footerComp = <Text style= {{color: theme.text,}}>More Tech Developing...</Text>

    return(
        <Container>
            <FlatList
                data={WayneTechItems}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator = {false}
                contentContainerStyle = {styles.contentContainer}
                ItemSeparatorComponent={seperatorComp}
                // ListHeaderComponent={headerComp}
                ListFooterComponent={footerComp}
                ListFooterComponentStyle={styles.footerComp}
                ListEmptyComponent={<Text>No Items</Text>}
                renderItem={({item}) => (
                    <View style={styles.row}>
                        <Image
                            source={MenuImages[item.id-1]}
                            style= {styles.menuImage}
                        />
                        <View style={styles.menuText}>
                            <Text style= {[styles.menuItemTitle, styles.menuItemText]}>{item.title}</Text>
                            <Text style={styles.menuItemText}>{item.description}</Text>
                        </View>
                        
                    </View>
                )}

                />
        </Container>
    )
}

function createStyles(theme, colorScheme){
    return StyleSheet.create({
        contentContainer: {
            paddingTop: 10,
            paddingBottom: 20,
            paddingHorizontal: 'auto',
            backgroundColor: theme.background,
            // width:'100%'
        },

        seperator: {
            height: 1,
            backgroundColor: colorScheme === 'dark' ? 'papayawhip' : '#000000',
            width: '50%',
            maxWidth: 300,
            marginHorizontal: 'auto',
            marginBottom: 10
        },

        footerComp: {
            marginHorizontal: 'auto',
        },

        row: {
            flexDirection: 'column',
            width: '95%',
            maxWidth: 600,
            height: 'auto',
            marginBottom: 10,
            borderStyle: 'solid',
            borderColor: colorScheme === 'dark' ? 'papayawhip' : '#000',
            borderWidth: 1,
            borderRadius: 20,
            overflow: 'hidden',
            marginHorizontal: 'auto',
        },

        menuText: {
            width: '100%',
            paddingTop: 10,
            paddingLeft: 10,
            paddingRight: 5,
            marginBottom: 20,
            flexGrow: 1,
        },

        menuItemTitle:{
            fontSize: 18,
            marginVertical: 10,
            textDecorationLine: 'underline',
        },

        menuItemText: {
            color:colorScheme === 'dark' ? 'lightblue' : '#000',
        },

        menuImage: {
            width: 'auto',
            height: 150,
        }
    })
}