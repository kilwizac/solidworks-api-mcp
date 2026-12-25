---
type: method
interface: ISldWorks
member: GetBuildNumbers
returns: void
docset: sldworksapi
deprecated: true
since_version: 2009 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetBuildNumbers

Obsolete. Superseded by ISldWorks::GetBuildNumbers2.

## Signature

```csharp
void GetBuildNumbers(out System.String BaseVersion, out System.String CurrentVersion)
```

## Parameters

- `BaseVersion` (System.String): SOLIDWORKS major revision number
- `CurrentVersion` (System.String): SOLIDWORKS build number

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of ISldWorks.GetBuildNumbers](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~GetBuildNumbers.html)

## See Also

- `ISldWorks.VersionHistory`
- `ISldWorks.IGetVersionHistoryCount`
- `ISldWorks.IVersionHistory`
- `ISldWorks.RevisionNumber`
