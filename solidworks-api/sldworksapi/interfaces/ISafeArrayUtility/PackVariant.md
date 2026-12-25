---
type: method
interface: ISafeArrayUtility
member: PackVariant
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.PackVariant

Packs the specified native SOLIDWORKS Dispatch-based objects of the same data type into a Variant SafeArray and returns that packed Variant SafeArray to use in methods requiring passing a packed Variant SafeArray.

## Signature

```csharp
void PackVariant(ref System.Object VariantArray, System.Int32 Count, System.Int32 Type, ref System.Int32 Data)
```

The help page gives `VariantArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `VariantArray` (System.Object): Packed Variant SafeArray
- `Count` (System.Int32): Number of native SOLIDWORKS Dispatch-based objects of Type
- `Type` (System.Int32): Data type as defined in swSafeArrayType_e
- `Data` (System.Int32): Native SOLIDWORKS Dispatch-based objects of Type

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Scale Factor of Each Model View (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_CPlusPlus_COM.htm)

## See Also

- `ISafeArrayUtility.GetInfo`
- `ISafeArrayUtility.UnPackVariant`
