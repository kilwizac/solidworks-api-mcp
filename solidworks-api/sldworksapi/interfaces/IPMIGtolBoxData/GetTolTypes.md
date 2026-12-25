---
type: method
interface: IPMIGtolBoxData
member: GetTolTypes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# IPMIGtolBoxData.GetTolTypes

Gets the tolerance zone types in this PMI Gtol frame box.

## Signature

```csharp
System.Object GetTolTypes()
```

## Return Value

Array of tolerance zone types as defined in swGtolTolType_e

## Remarks

The tolerance zone types returned by this method map on-to-one and onto with tolerance zone values returned by IPMIGtolBoxData::GetTolTypeValues.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
