---
type: method
interface: ISldWorks
member: LoadAdminSettingsFile
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.LoadAdminSettingsFile

Loads the specified *.sldsettings file into SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

## Signature

```csharp
System.Int32 LoadAdminSettingsFile(System.String FilePath)
```

## Parameters

- `FilePath` (System.String): Full local path name of the *.sldsettings file to load

## Return Value

True if settings successfully applied, false if not

## Remarks

The 3DEXPERIENCE platform Admin authors the *.sldsettings platform file with settings appropriate for SOLIDWORKS Design connected to the 3DEXPERIENCE platform. At launch, SOLIDWORKS Design connected to the 3DEXPERIENCE platform reads a local copy. This method is used primarily by the 3DEXPERIENCE Add-in.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## See Also

- `ISldWorks.RestoreSettings`
- `ISldWorks.SaveSettings`
