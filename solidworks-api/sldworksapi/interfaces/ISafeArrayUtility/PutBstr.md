---
type: method
interface: ISafeArrayUtility
member: PutBstr
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.PutBstr

Adds the specified BSTR to a Variant SafeArray of BSTRs.

## Signature

```csharp
void PutBstr(ref System.Object VariantArray, System.Int32 Index, System.String Value)
```

The help page gives `VariantArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `VariantArray` (System.Object): Variant SafeArray of BSTRs
- `Index` (System.Int32): Index of BSTR
- `Value` (System.String): BSTR

## Remarks

Be aware that calling ISafeArrayUtility::PutBstr within a loop that inserts a BSTR repeatedly declared on the stack results in an array of pointers to the same BSTR; i.e., all elements of the SafeArray are the same, which is most likely not your intention. For example, you should avoid using code similar to the following:

for (ULONG ulIndex = 0L; ulIndex < ulSize; ulIndex++)
{
CString testString;
testString.Format(_T('Index = %d'), ulIndex);
CComBSTR bstrTemp = testString;
HRESULT hres = iSAUtil->PutBstr(&vPacked, ulIndex, bstrTemp);

bstrArray[ulIndex] = bstrTemp;
}

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ISafeArrayUtility.GetBstr`
