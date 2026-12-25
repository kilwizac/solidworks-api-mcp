---
type: method
interface: IDimXpertTolerance
member: GetTertiaryDatums
returns: System.Object
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertTolerance.GetTertiaryDatums

Gets all of the tertiary datums in this DimXpert geometric tolerance annotation.

## Signature

```csharp
System.Object GetTertiaryDatums()
```

## Return Value

Array of IDimXpertDatums

## Remarks

The members of the array returned by this method map to the members of the array returned by IGetDimXpertTolerance::GetTertiaryDatumModifiers.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
