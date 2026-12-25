---
type: method
interface: IDiagnoseResult
member: GetGapsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents]
---

# IDiagnoseResult.GetGapsCount

Gets the number of gaps on the body.

## Signature

```csharp
System.Int32 GetGapsCount()
```

## Return Value

Number of gaps

## Remarks

Call this method before calling IDiagnoseResult::GetCoEdgesAtGap and IDiagnoseResult::IGetCoEdgesAtGap.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4

## Examples

- [Get and Fill Gaps in Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_CSharp.htm)
- [Get and Fill Gaps in Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_VBNET.htm)
- [Get and Fill Gaps in Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_VB.htm)
