---
type: method
interface: IModelDoc2
member: InsertCompositeCurve
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertCompositeCurve

Inserts a composite curve based on selections.

## Signature

```csharp
System.Boolean InsertCompositeCurve()
```

## Remarks

To use this method, select the entities by calling IModelDocExtension::SelectByID2 with a mark number of 1.

See the SOLIDWORKS Help for information about which entities are valid for selection.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Insert a Composite Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_a_Composite_Curve_Example_CSharp.htm)
- [Insert a Composite Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_a_Composite_Curve_Example_VBNET.htm)
- [Insert a Composite Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_a_Composite_Curve_Example_VB.htm)
