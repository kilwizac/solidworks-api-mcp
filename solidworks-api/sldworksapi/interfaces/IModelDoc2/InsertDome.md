---
type: method
interface: IModelDoc2
member: InsertDome
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertDome

Inserts a dome.

## Signature

```csharp
void InsertDome(System.Double Height, System.Boolean ReverseDir, System.Boolean DoEllipticSurface)
```

## Parameters

- `Height` (System.Double): Height for the dome in meters
- `ReverseDir` (System.Boolean): True if you want to reverse the dome direction, false if not
- `DoEllipticSurface` (System.Boolean): RUE if you want the dome to be an elliptical surface, false if not

## Remarks

Before using this method, you must select the face for the dome using a selection mark of 1. See IModelDocExtension::SelectByID2.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create and Modify Dome Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_CSharp.htm)
- [Create and Modify Dome Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_VBNET.htm)
- [Create and Modify Dome Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_VB.htm)

## See Also

- `IDomeFeatureData2`
