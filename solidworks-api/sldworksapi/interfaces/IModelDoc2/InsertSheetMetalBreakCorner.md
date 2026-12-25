---
type: method
interface: IModelDoc2
member: InsertSheetMetalBreakCorner
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertSheetMetalBreakCorner

Inserts a break corner into a sheet metal part.

## Signature

```csharp
void InsertSheetMetalBreakCorner(System.Int32 Type, System.Double Distance)
```

## Parameters

- `Type` (System.Int32): Corner type as defined in swBreakCornerTypes_e
- `Distance` (System.Double): Distance to break from corner

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Modify Break Corner Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Break_Corner_Feature_Example_CSharp.htm)
- [Modify Break Corner Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Break_Corner_Feature_Example_VBNET.htm)
- [Modify Break Corner Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Break_Corner_Feature_Example_VB.htm)

## See Also

- `IBreakCornerFeatureData`
