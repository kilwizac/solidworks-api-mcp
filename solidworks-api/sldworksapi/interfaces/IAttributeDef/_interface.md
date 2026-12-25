---
type: interface
interface: IAttributeDef
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IAttributeDef

Allows access to an attribute definition.

## Remarks

An attribute definition is an application-specific data packet that is automatically saved with the SOLIDWORKS file and reloaded when the file is opened. An application can create attribute data that is attached to an entity in a SOLIDWORKS document.

The attribute definition describes a template for the data packet. The definition contains the names of the parameters in the attribute, their types and default values. It also allows you to create instances of the definition on entities in your model.

The general sequence of steps in IAttribute creation is to:
1. Create an attribute definition (ISldWorks::DefineAttribute)
2. Add parameters to the attribute definition (IAttributeDef::AddParameter)
3. Register the attribute definition (IAttributeDef::Register)
4. Create instances of the attribute definition on objects throughout the model (IAttributeDef::CreateInstance5)

Perform Steps 1 through 3 only once for each working session. In other words, perform Steps 1 through 3 when your DLL or EXE is initially loaded or run. Until the DLL is unloaded or the EXE is closed, you can create an unlimited number of instances of the attribute definition.

## Examples

- [Create Attribute (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Attribute_Example_VB.htm)
- [Add Attribute to Feature and Include in Library Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Attribute_to_Feature_and_Include_in_Library_Feature_Example_CSharp.htm)
- [Add Attribute to Feature and Include in Library Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Attribute_to_Feature_and_Include_in_Library_Feature_Example_VBNET.htm)
- [Add Attribute to Feature and Include in Library Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Attribute_to_Feature_and_Include_In_Library_Feature_Example_VB.htm)

## Accessors

- `IAttribute.GetDefinition`
- `IAttribute.IGetDefinition`
- `ISldWorks.DefineAttribute`
- `ISldWorks.IDefineAttribute`
