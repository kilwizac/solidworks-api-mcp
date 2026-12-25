---
type: method
interface: IPMIGtolBoxData
member: GetTolTypeValues
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# IPMIGtolBoxData.GetTolTypeValues

Gets the tolerance zone values in this PMI Gtol frame box.

## Signature

```csharp
System.Object GetTolTypeValues()
```

## Return Value

Array of tolerance zone values

## Remarks

The array returned by this method maps one-to-one and onto with the array returned by IPMIGtolBoxData::GetTolTypes.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## See Also

- `IPMIGtolBoxData.Unit`
