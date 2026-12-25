---
type: method
interface: ISldWorks
member: SetMissingReferencePathName
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [core, documents, ui]
---

# ISldWorks.SetMissingReferencePathName

Sets the missing reference file name. Use with the SOLIDWORKS event ReferenceNotFoundNotify.

## Signature

```csharp
void SetMissingReferencePathName(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path and filename of the missing reference

## Remarks

Use with the SOLIDWORKS event ReferenceNotFoundNotify.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0
