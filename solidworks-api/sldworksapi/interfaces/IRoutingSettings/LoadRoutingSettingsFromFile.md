---
type: method
interface: IRoutingSettings
member: LoadRoutingSettingsFromFile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [file-io]
---

# IRoutingSettings.LoadRoutingSettingsFromFile

Loads routing settings from the specified file.

## Signature

```csharp
System.Boolean LoadRoutingSettingsFromFile(System.String RoutingSettingsFilename)
```

## Parameters

- `RoutingSettingsFilename` (System.String): Full path name of the .sqy file from which to load the routing settings

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IRoutingSettings.LoadDefaultRoutingSettings`
- `IRoutingSettings.SaveRoutingSettingsToFile`
