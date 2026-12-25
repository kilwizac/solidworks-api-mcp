---
type: method
interface: IModelDoc2
member: Parameter
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.Parameter

Gets the specified parameter.

## Signature

```csharp
System.Object Parameter(System.String StringIn)
```

## Parameters

- `StringIn` (System.String): Name of parameter (for example, "D1@Base-Revolve")

## Return Value

Parameter (see Remarks)

## Remarks

Most parameters are dimensions.

The StringIn argument must be the fully qualified dimension name (for example, "D1@Base-Extrude") for this method. However, the full dimension name is not needed if you use IFeature::IParameter or IFeature::Parameter.

Some characters are recognized as special characters. The use of these characters in names or parts or features can cause this method to fail to return a dimension. These special characters are not recognized in names of parts or features:
- at sign (@)
- period (.)
- backslash (/)

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Change Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Dimension_Example_VB.htm)
- [Get Depth of Extrusion (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Depth_of_Extrusion_Example_VB.htm)
- [Modify Plane By Changing System Value (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Plane_by_Changing_System_Value_Example_VB.htm)
- [Recalculate Bounding Box (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Recalculate_Bounding_Box_Example_CSharp.htm)
- [Recalculate Bounding Box (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Recalculate_Bounding_Box_Example_VBNET.htm)
- [Recalculate Bounding Box (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Recalculate_Bounding_Box_Example_VB.htm)

## See Also

- `IModelDoc2.IParameter`
- `IModelDoc2.SetParamValue`
