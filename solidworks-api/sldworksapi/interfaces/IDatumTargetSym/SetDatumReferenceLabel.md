---
type: method
interface: IDatumTargetSym
member: SetDatumReferenceLabel
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [dimensions]
---

# IDatumTargetSym.SetDatumReferenceLabel

Sets the specified datum target reference label.

## Signature

```csharp
System.Boolean SetDatumReferenceLabel(System.Int32 WhichOne, System.String Text)
```

## Parameters

- `WhichOne` (System.Int32): 0-based index indicating the datum reference label to set
- `Text` (System.String): Datum reference label

## Return Value

True if the datum reference label is set successfully, false if it was not

## Remarks

Use IDatumTargetSym::GetDatumReferenceLabel to get the datum target reference labels.

To see the change in a drawing, call IModelDoc2::GraphicsRedraw2.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Insert and Modify Datum Target Symbol (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Modify_Datum_Target_Symbol_Example_CSharp.htm)
- [Insert and Modify Datum Target Symbol (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Modify_Datum_Target_Symbol_Example_VBNET.htm)
- [Insert and Modify Datum Target Symbol (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Modify_Datum_Target_Symbol_Example_VB.htm)
