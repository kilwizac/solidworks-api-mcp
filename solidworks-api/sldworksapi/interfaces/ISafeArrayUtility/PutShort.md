---
type: method
interface: ISafeArrayUtility
member: PutShort
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.PutShort

Adds the specified short value to a Variant SafeArray of short values.

## Signature

```csharp
void PutShort(ref System.Object VariantArray, System.Int32 Index, System.Int16 Value)
```

The help page gives `VariantArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `VariantArray` (System.Object): Variant SafeArray of short values
- `Index` (System.Int32): Index of short value
- `Value` (System.Int16): Short value

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ISafeArrayUtility.GetShort`
