---
type: method
interface: IModeler
member: SetTolerances
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents]
---

# IModeler.SetTolerances

Obsolete. Superseded by IModeler::GetToleranceValue and IModeler::SetToleranceValue.

## Signature

```csharp
System.Boolean SetTolerances(ref System.Int32 ToleranceIDArray, ref System.Double ToleranceValueArray, System.Int32 NumTol)
```

## Parameters

- `ToleranceIDArray` (System.Int32): Type of tolerance you want to set as defined in swTolerances_e
- `ToleranceValueArray` (System.Double): New tolerance value in meters for the specified tolerance type
- `NumTol` (System.Int32): Original value of the specified tolerance type
