---
type: method
interface: IConfigurationManager
member: SetExpanded
returns: void
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [documents]
---

# IConfigurationManager.SetExpanded

Sets whether to display and expand all of the configuration nodes in the specified pane of the ConfigurationManager.

## Signature

```csharp
void SetExpanded(System.Int32 WhichPane, System.Boolean Expand)
```

## Parameters

- `WhichPane` (System.Int32):

  Display pane as defined in swFeatMgrPane_e:
  - swFeatMgrPaneTop
  - swFeatMgrPaneBottom
- `Expand` (System.Boolean): True to expand all of the nodes, false to collapse them

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Work With Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Work_with_Configurations_Example_VB.htm)

## See Also

- `IConfiguration.SetExpanded`
