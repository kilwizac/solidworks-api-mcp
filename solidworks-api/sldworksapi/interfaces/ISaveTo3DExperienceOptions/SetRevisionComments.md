---
type: method
interface: ISaveTo3DExperienceOptions
member: SetRevisionComments
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP3.1
categories: [documents, file-io]
---

# ISaveTo3DExperienceOptions.SetRevisionComments

Sets the specified revision comments when saving a document in SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

## Signature

```csharp
System.Boolean SetRevisionComments(System.String RevisionComments)
```

## Parameters

- `RevisionComments` (System.String): Save comments

## Return Value

True if the document saved successfully, false if not

## Availability

SOLIDWORKS 2020 SP3.1 and later

## Examples

- [IPLMObjectSpecification](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPLMObjectSpecification.html)
