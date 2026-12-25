---
type: method
interface: IBodyFolder
member: SetAutomaticUpdate
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, geometry]
---

# IBodyFolder.SetAutomaticUpdate

Sets whether to automatically update cut lists.

## Signature

```csharp
System.Boolean SetAutomaticUpdate(System.Boolean Update)
```

## Parameters

- `Update` (System.Boolean): True to automatically update cut lists, false to update them manually

## Return Value

True if successful, false if not

## Remarks

| To update cut lists... | Call... |
|---|---|
| Manually | IBodyFolder::UpdateCutList |
| Automatically | IBodyFolder::SetAutomaticUpdate |

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

See the IBodyFolder examples.

## See Also

- `IBodyFolder.GetAutomaticUpdate`
