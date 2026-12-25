---
type: method
interface: ISafeArrayUtility
member: GetByte
returns: System.Byte
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.GetByte

Gets the specified byte value in a Variant SafeArray of byte values.

## Signature

```csharp
System.Byte GetByte(System.Object VariantArray, System.Int32 Index)
```

## Parameters

- `VariantArray` (System.Object): Variant SafeArray of byte values
- `Index` (System.Int32): Index of byte value

## Return Value

Byte value

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Object's Persistent Reference ID (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Object_s_Persistent_Reference_ID_Example_CPlusPlus_COM.htm)

## See Also

- `ISafeArrayUtility.PutByte`
