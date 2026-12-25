---
type: method
interface: IConfiguration
member: SetExpanded
returns: void
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [documents]
---

# IConfiguration.SetExpanded

Sets whether to expand this configuration's node in the specified pane of the ConfigurationManager.

## Signature

```csharp
void SetExpanded(System.Int32 WhichPane, System.Boolean Expanded)
```

## Parameters

- `WhichPane` (System.Int32):

  Display pane as defined in swFeatMgrPane_e:
  - swFeatMgrPaneTop
  - swFeatMgrPaneBottom
- `Expanded` (System.Boolean): True to expand the node, false to collapse it

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IConfiguration.GetExpanded`
- `IConfigurationManager.SetExpanded`
