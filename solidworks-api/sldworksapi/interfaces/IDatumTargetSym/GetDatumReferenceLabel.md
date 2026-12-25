---
type: method
interface: IDatumTargetSym
member: GetDatumReferenceLabel
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [dimensions]
---

# IDatumTargetSym.GetDatumReferenceLabel

Gets the specified datum target reference label.

## Signature

```csharp
System.String GetDatumReferenceLabel(System.Int32 WhichOne)
```

## Parameters

- `WhichOne` (System.Int32): 0-based index indicating the datum reference label to get

## Return Value

Datum reference label

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Insert and Modify Datum Target Symbol (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Modify_Datum_Target_Symbol_Example_CSharp.htm)
- [Insert and Modify Datum Target Symbol (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Modify_Datum_Target_Symbol_Example_VBNET.htm)
- [Insert and Modify Datum Target Symbol (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Modify_Datum_Target_Symbol_Example_VB.htm)

## See Also

- `IDatumTargetSym.SetDatumReferenceLabel`
