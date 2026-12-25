---
type: method
interface: ICavityFeatureData
member: IGetComponents
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ICavityFeatureData.IGetComponents

Gets the design components for this cavity feature.

## Signature

```csharp
void IGetComponents(System.Int32 Count, out Component2 Comps)
```

## Parameters

- `Count` (System.Int32): Number of design components
- `Comps` (Component2):

  - in-process, unmanaged C++: Pointer to an array of IComponent2 objects of size count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

Call ICavityFeatureData::GetComponentsCount before calling this method.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## See Also

- `ICavityFeatureData.ISetComponents`
- `ICavityFeatureData.Components`
