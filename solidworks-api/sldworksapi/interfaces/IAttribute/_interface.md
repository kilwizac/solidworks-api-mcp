---
type: interface
interface: IAttribute
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IAttribute

Allows access to an attribute's values.

## Remarks

An attribute is a piece of information that can be stored on a body, component, entity (face, edge, vertex, loop2, or feature), and model if null.

After you place an attribute on an object, you can get the IAttribute object and get or set its parameter values. For example, you can place an attribute containing NC machining information on a face. You can then use that attribute in automation on the shop floor to know what feed or speed to use during the machining process.

You can also add attributes to a document object.

From the attribute instance you can get the:
- Attribute definition
- Associated entity
- Parameter values
- Instance name

## Examples

- [Add Attribute to Feature and Include in Library Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Attribute_to_Feature_and_Include_in_Library_Feature_Example_CSharp.htm)
- [Add Attribute to Feature and Include in Library Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Attribute_to_Feature_and_Include_in_Library_Feature_Example_VBNET.htm)
- [Add Attribute to Feature and Include in Library Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Attribute_to_Feature_and_Include_In_Library_Feature_Example_VB.htm)
- [Delete Attribute (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Attribute_Example_CSharp.htm)
- [Delete Attribute (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Attribute_Example_VBNET.htm)
- [Delete Attribute (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Attribute_Example_VB.htm)

## Accessors

- `IAttributeDef.CreateInstance5`
- `IBody2.FindAttribute`
- `IComponent2.FindAttribute`
- `IComponent2.IFindAttribute`
- `IEntity.FindAttribute`
- `IEntity.IFindAttribute`
- `IFeature.GetSpecificFeature2`
