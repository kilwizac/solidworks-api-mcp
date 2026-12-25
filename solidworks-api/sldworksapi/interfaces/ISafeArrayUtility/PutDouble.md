---
type: method
interface: ISafeArrayUtility
member: PutDouble
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.PutDouble

Adds the specified double value to a Variant SafeArray of double values.

## Signature

```csharp
void PutDouble(ref System.Object VariantArray, System.Int32 Index, System.Double Value)
```

The help page gives `VariantArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `VariantArray` (System.Object): Variant SafeArray of double values
- `Index` (System.Int32): Index of double value
- `Value` (System.Double): Double value

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ISafeArrayUtility.GetDouble`
