---
type: method
interface: IDimXpertTolerance
member: IGetSecondaryDatums
returns: DimXpertDatum
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertTolerance.IGetSecondaryDatums

Gets all of the secondary datums in this DimXpert tolerance annotation.

## Signature

```csharp
DimXpertDatum IGetSecondaryDatums(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of secondary datums

## Return Value

- in-process, unmanaged C++: Pointer to an array of IDimXpertDatum
- VBA, VB.NET, C#, and C++/CLI: Not supported

## Remarks

See In-process Methods for details about this type of method.

Before calling this method, call IDimXpertTolerance::GetSecondaryDatumCount to get the value for the Count parameter.

The members of the array returned by this method map to the members of the array returned by IGetDimXpertTolerance::IGetSecondaryDatumModifiers.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
