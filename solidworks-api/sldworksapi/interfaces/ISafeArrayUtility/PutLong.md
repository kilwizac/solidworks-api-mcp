---
type: method
interface: ISafeArrayUtility
member: PutLong
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.PutLong

Adds the specified long value to a Variant SafeArray of long values.

## Signature

```csharp
void PutLong(ref System.Object VariantArray, System.Int32 Index, System.Int32 Value)
```

The help page gives `VariantArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `VariantArray` (System.Object): Variant SafeArray of long values
- `Index` (System.Int32): Index of long value
- `Value` (System.Int32): Long value

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ISafeArrayUtility.GetLong`
