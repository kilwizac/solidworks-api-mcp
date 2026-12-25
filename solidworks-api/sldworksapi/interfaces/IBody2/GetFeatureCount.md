---
type: method
interface: IBody2
member: GetFeatureCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [documents, features, geometry]
---

# IBody2.GetFeatureCount

Gets the number of features in this body in a multibody sheet metal part.

## Signature

```csharp
System.Int32 GetFeatureCount()
```

## Return Value

Number of features in this body

## Remarks

The features of a body in a multibody sheet metal part are located in the solid bodies folder in the FeatureManager design tree.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Features of Multibody Sheet Metal Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Features_of_Multibody_Sheet_Metal_Part_Example_CSharp.htm)
- [Get Features of Multibody Sheet Metal Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Features_of_Multibody_Sheet_Metal_Part_Example_VBNET.htm)
- [Get Features of Multibody Sheet Metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Features_of_Multibody_Sheet_Metal_Part_Example_VB.htm)

## See Also

- `IBody2.GetFeatures`
- `IBody2.IGetFeatures`
- `IBodyFolder`
- `IBodyFolder.GetBodies`
- `IBodyFolder.GetBodyCount`
- `IBodyFolder.IGetBodies`
