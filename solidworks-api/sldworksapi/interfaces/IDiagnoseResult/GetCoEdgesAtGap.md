---
type: method
interface: IDiagnoseResult
member: GetCoEdgesAtGap
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents, geometry]
---

# IDiagnoseResult.GetCoEdgesAtGap

Gets the coedges at the specified gap.

## Signature

```csharp
System.Object GetCoEdgesAtGap(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index number of the gap to get

## Return Value

Array of coedges

## Remarks

Call IDiagnoseResult::GetGapsCount before calling this method to determine the index number of the gap to get on this body.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4

## Examples

- [Get and Fill Gaps in Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_CSharp.htm)
- [Get and Fill Gaps in Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_VBNET.htm)
- [Get and Fill Gaps in Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_VB.htm)

## See Also

- `IDiagnoseResult.GetCoEdgesCountAtGap`
- `IDiagnoseResult.IGetCoEdgesAtGap`
