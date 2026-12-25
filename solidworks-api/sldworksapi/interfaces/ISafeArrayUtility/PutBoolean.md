---
type: method
interface: ISafeArrayUtility
member: PutBoolean
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.PutBoolean

Adds the specified Boolean value to a Variant SafeArray of Boolean values.

## Signature

```csharp
void PutBoolean(ref System.Object VariantArray, System.Int32 Index, System.Boolean Value)
```

The help page gives `VariantArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `VariantArray` (System.Object): Variant SafeArray of Boolean values
- `Index` (System.Int32): Index of Boolean value
- `Value` (System.Boolean): Boolean value

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ISafeArrayUtility.GetBoolean`
