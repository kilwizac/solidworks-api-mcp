---
type: method
interface: ISafeArrayUtility
member: PutLongLong
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.PutLongLong

Adds the specified long long value to a Variant SafeArray of long long values.

## Signature

```csharp
void PutLongLong(ref System.Object VariantArray, System.Int32 Index, System.Int64 Value)
```

The help page gives `VariantArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `VariantArray` (System.Object): Variant SafeArray of long long values
- `Index` (System.Int32): Index of long long value
- `Value` (System.Int64): Long long value

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ISafeArrayUtility.GetLongLong`
