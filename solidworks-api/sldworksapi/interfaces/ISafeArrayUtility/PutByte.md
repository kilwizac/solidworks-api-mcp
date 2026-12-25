---
type: method
interface: ISafeArrayUtility
member: PutByte
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.PutByte

Adds the specified byte value to a Variant SafeArray of byte values.

## Signature

```csharp
void PutByte(ref System.Object VariantArray, System.Int32 Index, System.Byte Value)
```

The help page gives `VariantArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `VariantArray` (System.Object): Variant SafeArray of byte values
- `Index` (System.Int32): Index of byte value
- `Value` (System.Byte): Byte value

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ISafeArrayUtility.GetByte`
