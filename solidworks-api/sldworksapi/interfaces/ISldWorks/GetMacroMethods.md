---
type: method
interface: ISldWorks
member: GetMacroMethods
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetMacroMethods

Gets the names of the modules in the specified macro.

## Signature

```csharp
System.Object GetMacroMethods(System.String FilePathName, System.Int32 Filter)
```

## Parameters

- `FilePathName` (System.String): Path and macro filename whose module names you want
- `Filter` (System.Int32): Filter as defined in swMacroMethods_e

## Return Value

Array of names of the modules in FilePathName

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISldWorks.GetCurrentMacroPathFolder`
- `ISldWorks.GetCurrentMacroPathName`
- `ISldWorks.GetCurrentWorkingDirectory`
- `ISldWorks.RunMacro`
