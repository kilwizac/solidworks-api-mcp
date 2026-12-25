---
type: property
interface: IDocumentSpecification
member: LoadExternalReferencesInMemory
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [documents]
readonly: false
---

# IDocumentSpecification.LoadExternalReferencesInMemory

Gets or sets whether to load external references in memory when opening a document.

## Signature

```csharp
System.Boolean LoadExternalReferencesInMemory {get; set;}
```

## Return Value

True to load external references in memory, false (default) to not

## Remarks

This property is:
- not valid for opening 3DEXPERIENCE files using SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

- valid only if swUserPreferenceIntegerValue_e.swLoadExternalReferences is not set to swLoadExternalReferences_e.swLoadExternalReferences_None.

Note: The System Options > External References > Load documents in memory only user preference and swUserPreferenceToggle_e.swExtRefLoadRefDocsInMemory are ignored when opening documents through the API because this method and ISldWorks::OpenDoc6 (swOpenDocOptions_e.swOpenDocOptions_LoadExternalReferencesInMemory) have sole control of reference loading.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
