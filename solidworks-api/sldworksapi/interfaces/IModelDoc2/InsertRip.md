---
type: method
interface: IModelDoc2
member: InsertRip
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertRip

Creates a rip feature.

## Signature

```csharp
void InsertRip(System.Double Gap)
```

## Parameters

- `Gap` (System.Double): Size of the rip gap

## Remarks

The direction of the rip is determined by the Mark value used to select the edges along which to rip.

| Direction | Selection Mark | IRipFeatureData::GetDirection |
|---|---|---|
| Current | 16 | 0 |
| Other | 32 | 1 |
| Both | 64 | 2 |

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Access Edges on Rip Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_and_Release_Access_to_Edges_Example_VB.htm)
- [Access Edges on Rip Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_and_Release_Access_to_Edges_Example_VBNET.htm)
- [Access Edges on Rip Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_and_Release_Access_to_Edges_Example_CSharp.htm)

## See Also

- `IRipFeatureData`
