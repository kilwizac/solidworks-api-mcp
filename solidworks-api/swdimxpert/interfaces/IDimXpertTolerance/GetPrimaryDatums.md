---
type: method
interface: IDimXpertTolerance
member: GetPrimaryDatums
returns: System.Object
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertTolerance.GetPrimaryDatums

Gets all of the primary datums in this DimXpert geometric tolerance annotation.

## Signature

```csharp
System.Object GetPrimaryDatums()
```

## Return Value

Array of IDimXpertDatums

## Remarks

The members of the array returned by this method map to the members of the array returned by IGetDimXpertTolerance::GetPrimaryDatumModifiers.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
