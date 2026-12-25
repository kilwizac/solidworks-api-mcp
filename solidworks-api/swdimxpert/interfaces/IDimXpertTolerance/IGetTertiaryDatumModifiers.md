---
type: method
interface: IDimXpertTolerance
member: IGetTertiaryDatumModifiers
returns: swDimXpertMaterialConditionModifier_e
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertTolerance.IGetTertiaryDatumModifiers

Gets all of the tertiary datum modifiers in this DimXpert geometric tolerance annotation.

## Signature

```csharp
swDimXpertMaterialConditionModifier_e IGetTertiaryDatumModifiers(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of tertiary datum modifiers

## Return Value

- in-process, unmanaged C++: Pointer to an array of integers
- VBA, VB.NET, C#, and C++/CLI: Not supported

## Remarks

See In-process Methods for details about this type of method.

Before calling this method, call IDimXpertTolerance::GetTertiaryDatumCount to get the value for the Count parameter.

The members of the array returned by this method map to the members of the array returned by IGetDimXpertTolerance::IGetTertiaryDatums.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
