---
type: method
interface: ISldWorks
member: IsRapidDraft
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [core, documents, ui]
---

# ISldWorks.IsRapidDraft

Gets whether the specified drawing file is in SOLIDWORKS Detached format.

## Signature

```csharp
System.Boolean IsRapidDraft(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the drawing file

## Return Value

True if the file is in RapidDraft format, false if not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0
