---
type: method
interface: IDimXpertTolerance
member: GetPrimaryDatumModifiers
returns: System.Object
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertTolerance.GetPrimaryDatumModifiers

Gets all of the primary datum modifiers in this DimXpert geometric tolerance annotation.

## Signature

```csharp
System.Object GetPrimaryDatumModifiers()
```

## Return Value

Array of integers as defined in swDimXpertMaterialConditionModifier_e

## Remarks

The members of the array returned by this method map to the members of the array returned by IGetDimXpertTolerance::GetPrimaryDatums.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
