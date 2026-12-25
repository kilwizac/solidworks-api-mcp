---
type: method
interface: IComponent2
member: GetModelMaterialPropertyValues
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [assemblies]
---

# IComponent2.GetModelMaterialPropertyValues

Gets the material properties of this lightweight component in the specified configuration.

## Signature

```csharp
System.Object GetModelMaterialPropertyValues(System.String ConfigName)
```

## Parameters

- `ConfigName` (System.String): Name of configuration

## Return Value

An array of 9 doubles (see Remarks)

## Remarks

The contents of the returned array:

[ R, G, B, Ambient, Diffuse, Specularity, Shininess, Transparency, Emission ]

Valid values are between 0.0 and 1.0, inclusive. Multiply the R, G, and B values by 255 to obtain the red, green, and blue component values. Multiply the other values in the array by 100 to obtain percentages. If all values in the array are -1, then material property values were not assigned to this component, and the component has the same default properties as the user interface.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get Model Material Property Values (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Model_Material_Property_Values_Example_VB.htm)
- [Get Model Material Property Values (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Model_Material_Property_Values_Example_VBNET.htm)
- [Get Model Material Property Values (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Model_Material_Property_Values_Example_CSharp.htm)

## See Also

- `IComponent2.GetMaterialPropertyValues2`
- `IComponent2.IGetModelMaterialPropertyValues`
- `IComponent2.HasMaterialPropertyValues`
