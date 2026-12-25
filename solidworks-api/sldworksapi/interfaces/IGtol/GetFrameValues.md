---
type: method
interface: IGtol
member: GetFrameValues
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IGtol.GetFrameValues

Gets an array that describes the text that appears in each of the fields of the specified GTol frame.

## Signature

```csharp
System.Object GetFrameValues(System.Int16 FrameNumber)
```

## Parameters

- `FrameNumber` (System.Int16): Frame number to examine (1 or 2)

## Return Value

Array (see Remarks)

## Remarks

This method is valid only if this Gtol was created in a version of SOLIDWORKS earlier than 2022.

Format of return array of strings is:

retval[0] = Tolerance 1

retval[1] = Tolerance 2

retval[2] = Datum 1

retval[3] = Datum 2

retval[4] = Datum 3

## Examples

- [Get Text Items in GTol Frame (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Text_Items_in_GTol_Frame_VB.htm)
- [Get Text Items in GTol Frame (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Text_Items_in_GTol_Frame_Example_VBNET.htm)
- [Get Text Items in GTol Frame (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Text_Items_in_GTol_Frame_Example_CSharp.htm)

## See Also

- `IGtol.GetFrameCount`
- `IGtol.GetFrameDiameterSymbols`
- `IGtol.GetFrameSymbols2`
- `IGtol.IGetFrameDiameterSymbols`
- `IGtol.IGetFrameSymbols2`
- `IGtol.IGetFrameValues`
- `IGtol.SetFrameSymbols2`
- `IGtol.SetFrameValues`
