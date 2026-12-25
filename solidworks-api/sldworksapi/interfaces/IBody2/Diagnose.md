---
type: method
interface: IBody2
member: Diagnose
returns: DiagnoseResult
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents, geometry]
---

# IBody2.Diagnose

Gets the IDiagnoseResult object for this body.

## Signature

```csharp
DiagnoseResult Diagnose()
```

## Return Value

Pointer to the IDiagnoseResult object

## Remarks

Use the IDiagnoseResult object to get the gaps and coedges in each gap on this body.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12

## Examples

- [Get and Fill Gaps in Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_CSharp.htm)
- [Get and Fill Gaps in Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_VBNET.htm)
- [Get and Fill Gaps in Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_VB.htm)
