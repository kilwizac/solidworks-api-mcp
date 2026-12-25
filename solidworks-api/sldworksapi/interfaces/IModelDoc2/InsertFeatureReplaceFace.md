---
type: method
interface: IModelDoc2
member: InsertFeatureReplaceFace
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, features, geometry, ui]
---

# IModelDoc2.InsertFeatureReplaceFace

Creates a Replace Face feature.

## Signature

```csharp
void InsertFeatureReplaceFace()
```

## Return Value

True if the edges match, false if not

## Remarks

Before calling this method, select the faces to replace by calling IModelDocExtension::SelectByID2 with Marks of 1 and select the replacement surfaces by calling IModelDocExtension::SelectByID2 with Marks of 2.

See SOLIDWORKS Help for details about the Replace Face feature.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Replace Face Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Face_Example_VB.htm)
- [Create Replace Face Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Face_Example_VBNET.htm)
- [Create Replace Face Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Face_Example_CSharp.htm)

## See Also

- `IReplaceFaceFeatureData`
