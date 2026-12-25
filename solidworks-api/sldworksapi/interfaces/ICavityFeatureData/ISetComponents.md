---
type: method
interface: ICavityFeatureData
member: ISetComponents
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ICavityFeatureData.ISetComponents

Sets the design components for this cavity feature.

## Signature

```csharp
void ISetComponents(System.Int32 Count, ref Component2 Comps)
```

## Parameters

- `Count` (System.Int32): Number of design components
- `Comps` (Component2):

  - in-process, unmanaged C++: Pointer to an array of IComponent2 objects of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## See Also

- `ICavityFeatureData.IGetComponents`
- `ICavityFeatureData.GetComponentsCount`
- `ICavityFeatureData.Components`
