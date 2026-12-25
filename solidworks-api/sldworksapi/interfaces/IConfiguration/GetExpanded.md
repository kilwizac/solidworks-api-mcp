---
type: method
interface: IConfiguration
member: GetExpanded
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [documents]
---

# IConfiguration.GetExpanded

Gets whether this configuration's node is expanded in the specified pane of the ConfigurationManager.

## Signature

```csharp
System.Boolean GetExpanded(System.Int32 WhichPane)
```

## Parameters

- `WhichPane` (System.Int32):

  Valid options in swFeatMgrPane_e:
  - swFeatMgrPaneTop
  - swFeatMgrPaneBottom

## Return Value

True if node is expanded, false if not

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IConfiguration.SetExpanded`
