---
type: method
interface: ISldWorks
member: GetBuildNumbers2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2011 SP5
categories: [core, documents, ui]
---

# ISldWorks.GetBuildNumbers2

Gets the build, major revision, and hot fix numbers of the SOLIDWORKS Design application.

## Signature

```csharp
void GetBuildNumbers2(out System.String BaseVersion, out System.String CurrentVersion, out System.String HotFixes)
```

## Parameters

- `BaseVersion` (System.String): Major revision number
- `CurrentVersion` (System.String): Build number
- `HotFixes` (System.String): Hot fix numbers

## Remarks

Example outputs:

SOLIDWORKS major revision number: SW2009_a1

SOLIDWORKS build number: d080407.062

## Availability

SOLIDWORKS 2011 SP05, Revision Number 19.5

## Examples

- [Get Build Numbers (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Build_Numbers_Example_VB.htm)
- [Get Build Numbers (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Build_Numbers_Example_VBNET.htm)
- [Get Build Numbers (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Build_Numbers_Example_CSharp.htm)

## See Also

- `ISldWorks.VersionHistory`
- `ISldWorks.IVersionHistory`
- `ISldWorks.IGetVersionHistoryCount`
- `ISldWorks.RevisionNumber`
